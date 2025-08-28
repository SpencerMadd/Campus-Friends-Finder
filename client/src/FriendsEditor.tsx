import React, { Component } from 'react';

type FriendsEditorProps = {
  currentUser: string;      
  users: string[];               
  friends: string[];            
  onUpdateFriends: (friends: string[]) => void;  
};

type FriendsEditorState = {
  selectedFriends: string[];      
};

export class FriendsEditor extends Component<FriendsEditorProps, FriendsEditorState> {
  constructor(props: FriendsEditorProps) {
    super(props);

    this.state = {
      selectedFriends: props.friends || []
    };
  }

  render = (): JSX.Element => {
    return (
      <div className="friends-editor">
        <p>Manage your friends:</p>
        <div className="friends-grid">
          {this.renderFriendsList()}
        </div>
      </div>
    );
  };

  renderFriendsList = (): JSX.Element => {
    const friends: Array<JSX.Element> = [];
    for (const user of this.props.users) {
      if (user !== this.props.currentUser) {
        const isFriend = this.state.selectedFriends.includes(user);
        friends.push(
          <div key={user}>
            <span>{user}</span>
            <button
              className={isFriend ? "unfriend-button" : "friend-button"}
              onClick={() => this.doToggleClick(user)}
            >
              {isFriend ? "Unfriend" : "Friend"}
            </button>
          </div>
        );
      }
    }
    return <>{friends}</>;
  };

  doToggleClick = (user: string): void => {
    if(this.state.selectedFriends.includes(user)) {
      const newFriends = this.state.selectedFriends.filter(f => f !== user);
      this.setState({ selectedFriends: newFriends });
      this.props.onUpdateFriends(newFriends);
    } else {
      this.setState({ selectedFriends: this.state.selectedFriends.concat(user) });
      this.props.onUpdateFriends(this.state.selectedFriends.concat(user));

    }
}
}